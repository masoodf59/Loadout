import ModalStructure from "@src/components/ModalStructure/ModalStructure";
import { useNavigate } from "react-router-dom";
interface SellModalProps {
  isVisible: boolean;
  onClose: () => void;
}
const SellModal: React.FC<SellModalProps> = ({ isVisible, onClose }) => {
  const navigate = useNavigate();
  const handleLogin = () => {
    onClose();
    navigate("/signin");
  };
  return (
    <div>
      <ModalStructure
        isVisible={isVisible}
        onClose={onClose}
        modalClassName=""
        labelText="Login Required"
      >
        <div className="py-4">
          <p className="mb-4 text-gray-700">
            You need to log in with your account.
          </p>
          <div className="flex justify-center gap-3">
            <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">
              Cancel
            </button>
            <button
              onClick={handleLogin}
              className="px-4 py-2 rounded bg-[#1F2937] text-white"
            >
              Continue
            </button>
          </div>
        </div>
      </ModalStructure>
    </div>
  );
};

export default SellModal;
