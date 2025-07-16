import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import useAuth from '../../../hooks/useAuth';


const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { id } = useParams();
  const { user } = useAuth(); // ✅ get logged-in user

  const [error, setError] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [processing, setProcessing] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const res = await axios.get(`https://the-market-tracker-server.vercel.app/products/${id}`);
      return res.data;
    },
  });

  useEffect(() => {
    if (product) {
      const orderData = {
        product_id: id,
        user_email: user?.email,
        amount: product.items.reduce((sum, item) => sum + item.price, 0),
        product_info: product,
      };

      axios
        .post('https://the-market-tracker-server.vercel.app/create-payment-intent', orderData)
        .then((res) => {
          setClientSecret(res.data.clientSecret);
        })
        .catch((err) => {
          console.error("Payment intent error:", err.response?.data || err.message);
          toast.error("Failed to create payment intent.");
        });
    }
  }, [product, id, user?.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setProcessing(true);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card,
        billing_details: {
          name: product?.vendor_name || 'Unknown',
        },
      },
    });

    if (error) {
      setError(error.message);
      setProcessing(false);
    } else {
      setError('');
      toast.success(" Payment Successful!");

      const order = {
        transactionId: paymentIntent.id,
        user_email: user?.email, 
        product_id: product._id,
        product_name: product.items[0]?.name || "N/A",
        amount: paymentIntent.amount / 100,
        date: new Date().toISOString(),
        status: "paid",
        market_name: product.market_name,
      };

      await axios.post("https://the-market-tracker-server.vercel.app/orders", order);
      setProcessing(false);
    }
  };

  if (isLoading) return <p className="text-center mt-10">Loading product...</p>;

  return (
    <div className="max-w-xl mx-auto p-6 shadow-lg mt-35 bg-white rounded-lg">
        <ToastContainer></ToastContainer>
        
      <h2 className="text-2xl font-bold mb-2">Pay for: {product.market_name}</h2>
      <p className="mb-4 text-gray-600">Total: ৳{product.items.reduce((sum, item) => sum + item.price, 0)}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <CardElement className="p-3 border rounded" />
        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={!stripe || !clientSecret || processing}
        >
          {processing ? "Processing..." : "Pay Now"}
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
};

export default PaymentForm;
