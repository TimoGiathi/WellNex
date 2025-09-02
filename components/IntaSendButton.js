export default function IntaSendButton({
  amount = 280,
  currency = "KES",
  onSuccess,
}) {
  const handlePay = () => {
    // Placeholder: Integrate IntaSend API here
    alert("IntaSend payment flow would start here.");
    if (onSuccess) onSuccess();
  };
  return (
    <button
      className="w-full py-2 rounded bg-yellow-400 text-black font-semibold"
      onClick={handlePay}
    >
      Pay with Card / MPESA
    </button>
  );
}
