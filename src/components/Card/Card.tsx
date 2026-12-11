import styles from "./card.module.css";
import { motion } from "motion/react";
import { JSX } from "react/jsx-runtime";

type CardProps = {
  isLeft?: boolean;
  children: JSX.Element | JSX.Element[];
  isRow?: boolean;
  isCenter?: boolean;
};
const Card = ({ isLeft = false, children, isRow, isCenter }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${!isLeft ? styles.card_right : styles.card_left} ${isRow ? styles.flex_row : null} ${isCenter ? styles.isCenter : null}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
