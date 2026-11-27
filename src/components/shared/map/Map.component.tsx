const GoogleMap = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
      <iframe
        title="Nandu Ray Vidya Mandir Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d447.33099883935313!2d84.81898761409225!3d26.240624902408317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992d7005c0e8889%3A0xf4308c0bb223f0f5!2sKritpura%20Bazar!5e0!3m2!1sen!2sin!4v1785845508632!5m2!1sen!2sin"
        width="100%"
        height="350"
        loading="lazy"
        className="border-0"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
};

export default GoogleMap;