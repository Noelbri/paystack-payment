// Type declarations for Paystack
interface PaystackPop {
  newTransaction(options: {
    key: string;
    email: string;
    amount: number;
    reference?: string;
    metadata?: Record<string, any>;
    onSuccess: (transaction: any) => void;
    onCancel: () => void;
  }): void;
}

export interface PaymentData {
  email: string;
  amount: number;
  reference?: string;
  metadata?: Record<string, any>;
}

export interface PaymentResponse {
  status: boolean;
  message: string;
  data?: {
    reference: string;
    access_code: string;
    authorization_url: string;
  };
}

export class PaystackService {
  private publicKey: string;

  constructor(publicKey: string) {
    this.publicKey = publicKey;
  }

  /**
   * Initialize Paystack payment (client-side only)
   */
  async initializePayment(paymentData: PaymentData): Promise<PaymentResponse> {
    // Only run on client side
    if (typeof window === 'undefined') {
      throw new Error('Paystack service can only be used on the client side');
    }

    // Validate required parameters
    if (!this.publicKey || this.publicKey === '') {
      throw new Error('Paystack public key is not configured. Please add NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY to your environment variables.');
    }

    if (!paymentData.email || paymentData.email === '') {
      throw new Error('Email is required for payment');
    }

    if (!paymentData.amount || paymentData.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(paymentData.email)) {
      throw new Error('Please provide a valid email address');
    }

    try {
      // Dynamic import to avoid SSR issues
      const PaystackPop = (await import('@paystack/inline-js')).default as any;
      
      return new Promise((resolve, reject) => {
        const paystack = new PaystackPop();
        
        // Generate a unique reference if not provided
        const reference = paymentData.reference || `ref_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        paystack.newTransaction({
          key: this.publicKey,
          email: paymentData.email,
          amount: Math.round(paymentData.amount * 100), // Convert to kobo/cents and ensure integer
          reference: reference,
          metadata: paymentData.metadata || {},
          onSuccess: (transaction) => {
            console.log('Payment successful:', transaction);
            resolve({
              status: true,
              message: 'Payment successful',
              data: {
                reference: transaction.reference,
                access_code: transaction.access_code || '',
                authorization_url: transaction.authorization_url || ''
              }
            });
          },
          onCancel: () => {
            console.log('Payment cancelled by user');
            reject({
              status: false,
              message: 'Payment cancelled by user'
            });
          }
        });
      });
    } catch (error) {
      console.error('Paystack initialization error:', error);
      throw new Error(`Failed to initialize Paystack payment: ${error.message || 'Unknown error'}`);
    }
  }

}

// Export a singleton instance
export const paystackService = new PaystackService(
  process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || ''
);
