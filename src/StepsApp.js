import "./Steps.css";
import { useState } from "react";

const messages = ["Learn React", "Apply jobs", "Invest your new income"];

function StepsApp() {
    const [step, setStep] = useState(1);
    const [isOpen, setIsOpen] = useState(true);
    function handlePrevious() {
        step > 1 && setStep(step - 1);
    }
    function handleNext() {
        step < 3 && setStep(step + 1)
    }

    return (
        <div>
            <button className="close" onClick={() => setIsOpen(!isOpen)}>
                &times;
            </button>
            {isOpen && (
                <div className="steps">
                    <div className="numbers">
                        <div className={step >= 1 ? "active" : ""}>1</div>
                        <div className={step >= 2 ? "active" : ""}>2</div>
                        <div className={step >= 3 ? "active" : ""}>3</div>
                    </div>
                    <p className="message">
                        Step {step}: {messages[step - 1]}
                    </p>
                    <div className="buttons">
                        <Button bgColor="#7950f2" textColor="#fff" onClick={handlePrevious}>Previous <span>👈</span></Button>
                    <Button bgColor="#7950f2" textColor="#fff" onClick={handleNext}>Next <span>👉</span></Button>
                   
                    </div>
                </div>
            )}
        </div>
    );
}

function Button({bgColor, textColor, onClick, children}) {
    return (
        <button style={{ backgroundColor: bgColor, color: textColor }} onClick={onClick}>{children}</button>
    )
}

export default StepsApp;
