import { Modal } from "flowbite-react";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

export default function ModalPaymentComp({ open, onClose }) {
    return (
        <Modal show={open} onClose={onClose} size="sm">
            <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm">

                <div className="relative bg-slate-800 rounded-xl p-8 text-center w-full shadow-xl max-w-md">

                    <button onClick={onClose} className="absolute top-3 right-3 text-slate-400 hover:text-white">
                        <FaTimes className="text-sm" />
                    </button>

                    <FaCheckCircle className="mx-auto text-green-500 text-5xl mb-4" />

                    <h3 className="text-lg font-semibold text-white">Pembayaran Berhasil</h3>
                </div>
            </div>
        </Modal>
    );
}