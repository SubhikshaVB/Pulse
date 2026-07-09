import "./Window.css";

function Window({ title, children, onClose }) {

    return (

        <div className="window">

            <div className="windowHeader">

                <span>{title}</span>

                <button onClick={onClose}>

                    ✕

                </button>

            </div>

            <div className="windowBody">

                {children}

            </div>

        </div>

    );

}

export default Window;