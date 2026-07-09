import "./PlanetPopup.css";
import { motion, AnimatePresence } from "framer-motion";

function PlanetPopup({ planet, onClose }) {

    return (

        <AnimatePresence>

            {planet && (

                <motion.div
                    className="popupOverlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >

                    <motion.div
                        className="popupCard"
                        initial={{ scale: .5 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: .5 }}
                        transition={{ duration: .4 }}
                    >

                        <button
                            className="closeBtn"
                            onClick={onClose}
                        >
                            ✕
                        </button>

                        <div
                            className="planetLarge"
                            style={{
                                background: planet.color,
                                boxShadow: `0 0 60px ${planet.color}`
                            }}
                        />

                        <h1>{planet.title}</h1>

                        <h3>{planet.subtitle}</h3>

                        <p>{planet.description}</p>

                    </motion.div>

                </motion.div>

            )}

        </AnimatePresence>

    );

}

export default PlanetPopup;