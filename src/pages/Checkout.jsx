import { useContext, useEffect, useState, useRef } from "react";
import { CheckoutContext } from "../context/CheckoutContext";
import { LibraryContext } from "../context/LibraryContext";
import ModalPaymentComp from "../components/ModalPaymentComp";
import { useNavigate } from "react-router-dom";
import CardListHorizontal from "../components/CardListHorizontal";
import { Button } from "flowbite-react";

export default function Checkout() {
  const { checkoutItems, clearCheckout } = useContext(CheckoutContext);
  const { deleteAll } = useContext(LibraryContext);
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  const isFinishingPayment = useRef(false);

  useEffect(() => {
    if (!checkoutItems || checkoutItems.length === 0) {
      if (!isFinishingPayment.current) {
        navigate("/library");
      }
    }
  }, [checkoutItems, navigate])

  const totalProduct = checkoutItems.reduce((sum, i) => sum + Number(i.salePrice), 0);
  const appFee = totalProduct * 0.05;
  const totalPay = totalProduct + appFee;

  function handleFinishPayment() {
    isFinishingPayment.current = true;
    sessionStorage.setItem("paymentSuccess", "true");
    deleteAll();
    setOpenModal(true);
    clearCheckout();
    // navigate("/")
  }

  function handleCloseModal() {
    setOpenModal(false);
    navigate("/");
  }

  return (
    <>
      <CardListHorizontal data={checkoutItems} mode="checkout">
        <div className="bg-gray-800 rounded-lg shadow p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4 text-white">
            Detail Pembayaran
          </h3>

          <div className="flex justify-between mb-2 text-white">
            <span>Total Harga Produk</span>
            <span>${totalProduct.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-2 text-white">
            <span>Biaya Aplikasi</span>
            <span>${appFee.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-bold text-lg mt-4 text-white">
            <span>Total Bayar</span>
            <span>${totalPay.toFixed(2)}</span>
          </div>

          <div className="flex justify-end mt-6">
            <Button onClick={handleFinishPayment}>
              Selesaikan Pembayaran
            </Button>
          </div>
        </div>
      </CardListHorizontal>

      <ModalPaymentComp open={openModal} onClose={handleCloseModal} />
    </>
  );
}