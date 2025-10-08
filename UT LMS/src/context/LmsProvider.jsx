import { useContext } from 'react';
import { LmsContext } from '../context/LmsContext';

const Modal = () => {
  const { selectedItem, setSelectedItem, favoritesCount } = useContext(LmsContext);

  if (!selectedItem) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <button onClick={() => setSelectedItem(null)}>x</button>
        <div className="modal-card">
          <h2>{selectedItem.title}</h2>
          <p>{selectedItem.description}</p>
          <p><strong>Author:</strong> {selectedItem.author}</p>
          <p><strong>Date:</strong> {selectedItem.date}</p>
          <p><strong>Time:</strong> {selectedItem.time}</p>
        </div>
        <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
          ❤️ Total likes: {favoritesCount}
        </div>
      </div>
    </div>
  );
};

export default Modal;
