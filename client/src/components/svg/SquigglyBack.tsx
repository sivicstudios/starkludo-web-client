import { useLocation, useNavigate } from "react-router-dom";

const SquigglyBack = () => {
    const navigate = useNavigate();
    const location = useLocation();

    if (location.pathname === "/") return null; // Hide on homepage

    return (
        <div
            onClick={() => navigate(-1)}
            className="fixed top-4 left-4 z-50 cursor-pointer p-2 transition-all duration-300 ease-in-out 
                       hover:scale-125 hover:rotate-[-5deg] active:scale-100"
        >
            <svg
                className="w-20 drop-shadow-md transition-all duration-300 ease-in-out hover:drop-shadow-lg"
                viewBox="0 0 62 39"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M61.9999 27.2093L62 39L57.5 30.5349L50.9177 24.186V22.9767L50.0192 24.7907H41.3332V22.9767H39.5361L23.0627 20.5581L22.4636 19.0465L20.966 20.5581L13.7776 21.7674V28.4186L11.3815 29.0233L13.7776 29.9302L11.3815 39L5.9902 29.9302L6.88875 27.2093L5.09165 28.4186L-0.000137329 18.1395L8.68585 10.5814L9.88392 12.093V9.37209L24.8598 0L24.2607 5.44186L20.966 8.46512H22.4636L19.4685 14.5116L24.8598 12.093L42.2317 13L48.8211 18.1395L50.0192 21.1628L52.1158 19.6512L61.9999 27.2093Z"
                    fill="#735030"
                    className="transition-colors duration-300 hover:fill-[#854D15]"
                />
            </svg>
        </div>
    );
};

export default SquigglyBack;
