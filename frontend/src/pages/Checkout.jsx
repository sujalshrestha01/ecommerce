import { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";
import CryptoJS from "crypto-js";
import { v4 as uuidv4 } from "uuid";

const Checkout = () => {
  const { cart } = useContext(CartContext);

  // Calculate total
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Generate transaction data (demo)
  const { transaction_uuid, hashInBase64 } = useMemo(() => {
    const txId = uuidv4();
    const message = `total_amount=${total},transaction_uuid=${txId},product_code=EPAYTEST`;
    const hash = CryptoJS.HmacSHA256(message, "8gBm/:&EnhH.1/q"); // demo secret key
    const hashBase64 = CryptoJS.enc.Base64.stringify(hash);

    return { transaction_uuid: txId, hashInBase64: hashBase64 };
  }, [total]);

  return (
    <div className="p-6 max-w-md mx-auto mt-30">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <p>Total Amount: Rs. {total}</p>

      <form
        action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
        method="POST"
      >
        <input type="hidden" name="amount" value={total} />
        <input type="hidden" name="tax_amount" value="0" />
        <input type="hidden" name="total_amount" value={total} />
        <input type="hidden" name="transaction_uuid" value={transaction_uuid} />
        <input type="hidden" name="product_code" value="EPAYTEST" />
        <input type="hidden" name="product_service_charge" value="0" />
        <input type="hidden" name="product_delivery_charge" value="0" />

        {/* Use your existing local success/failure pages */}
        <input
          type="hidden"
          name="success_url"
          value={`http://localhost:5173/payment-success`}
        />
        <input
          type="hidden"
          name="failure_url"
          value={`http://localhost:5173/payment-failure`}
        />

        <input
          type="hidden"
          name="signed_field_names"
          value="total_amount,transaction_uuid,product_code"
        />
        <input type="hidden" name="signature" value={hashInBase64} />

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-3 rounded mt-4 hover:bg-green-700"
        >
          Pay with eSewa
        </button>
      </form>
    </div>
  );
};

export default Checkout;
