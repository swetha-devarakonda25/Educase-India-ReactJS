function PhoneFrame({ children }) {
  return (
    <div className="phone-shell">
      <div className="phone-screen">
        <div className="phone-notch">
          <div className="phone-camera" />
        </div>
        <div className="phone-screen-content">{children}</div>
        <div className="phone-home-indicator" />
      </div>
    </div>
  );
}

export default PhoneFrame;
