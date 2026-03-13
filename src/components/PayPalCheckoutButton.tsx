import { PayPalButtons } from "@paypal/react-paypal-js";
import { toast } from "sonner";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";

interface PayPalCheckoutButtonProps {
  amount: string;
  packageName: string;
}

const PayPalCheckoutButton = ({ amount, packageName }: PayPalCheckoutButtonProps) => {
  return (
    <div className="w-full mt-2 relative z-10 paypal-button-container">
      {/* 
        layout: "vertical" allows PayPal to render multiple funding sources (Cards, Venmo, etc.)
        tagline: false hides the "The safer, easier way to pay" text.
      */}
      <PayPalButtons
        style={{ layout: "vertical", tagline: false, color: "gold", shape: "rect", label: "checkout" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [
               {
                 description: `GameMedo ${packageName} Package`,
                 amount: {
                    currency_code: "USD",
                    value: amount,
                 },
               },
            ],
          });
        }}
        onApprove={async (data, actions) => {
          if (!actions.order) return;
          try {
            const details = await actions.order.capture();
            
            // Save purchase to Firestore
            try {
              await addDoc(collection(db, "purchases"), {
                packageName,
                amount,
                buyerName: details.payer?.name?.given_name + " " + (details.payer?.name?.surname || ""),
                buyerEmail: details.payer?.email_address,
                paypalOrderId: details.id,
                status: details.status,
                createdAt: new Date(),
              });
            } catch (dbErr) {
              console.error("Error saving purchase to DB:", dbErr);
              // We don't want to fail the user experience if our DB save fails, just log it.
            }

            toast.success(`Payment successful! Thank you ${details.payer?.name?.given_name}.`, {
              description: `You have purchased the ${packageName} package.`,
            });
          } catch (error) {
            console.error("PayPal Capture Error:", error);
            toast.error("Payment failed to process.", {
              description: "Please try again later.",
            });
          }
        }}
        onError={(err) => {
          console.error("PayPal Checkout Error:", err);
          toast.error("An error occurred with PayPal checkout.", {
            description: "Please refresh the page and try again.",
          });
        }}
        onCancel={() => {
          toast.info("Payment cancelled.");
        }}
      />
    </div>
  );
};

export default PayPalCheckoutButton;
