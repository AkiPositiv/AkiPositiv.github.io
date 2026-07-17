import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function App() {
  return <div className="p-8 text-white bg-[#0d1116] min-h-screen">Scaffold OK</div>;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
