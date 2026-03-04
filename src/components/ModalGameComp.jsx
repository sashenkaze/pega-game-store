import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react"

export default function ModalGameComp({ game, openModal, handleClose, handleConfirm }) {
    if (!game) {
        return null;
    }

    return (
        <>
            <Modal show={openModal} onClose={handleClose} className="backdrop-blur-sm" size="md">
                <ModalHeader className="ms-5 mt-2">Terms of Service</ModalHeader>
                <ModalBody>
                    <div className="flex flex-col items-center text-center space-y-4 max-w-md">
                        <img src={game.thumb} alt={game.title} className="w-7xl rounded" />
                        <div>
                            <p className="font-semibold text-base text-white">{game.title}</p>
                            <p className="text-sm text-slate-400 line-through">${game.normalPrice}</p>
                            <p className="text-lg font-bold text-primary text-white">${game.salePrice}</p>
                        </div>
                        <p className="text-xs text-slate-500">This purchase will add the game to your Library.</p>
                     </div>
                </ModalBody>
                <ModalFooter className="justify-center">
                    <Button onClick={() => handleConfirm(game, 1)}>Buy Now</Button>
                    <Button color="alternative" onClick={handleClose}>Cancel</Button>
                </ModalFooter>
            </Modal>
        </>
    );
}
