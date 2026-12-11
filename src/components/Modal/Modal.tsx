import { JSX, useEffect } from "react";
import styles from "./modal.module.css";
import { motion } from "motion/react";
import { X } from "lucide-react";

type ModalProps = {
  closeModal: () => void;
  children: JSX.Element | JSX.Element[] | null;
};
const Modal = ({ closeModal, children }: ModalProps) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeModal]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={styles.modal_container}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className={styles.modal_header}>
        <button className="icon-button" onClick={closeModal} aria-label="Close menu">
          <X size={20} />
        </button>
      </div>
      {children}
    </motion.div>
  );
};

export default Modal;
