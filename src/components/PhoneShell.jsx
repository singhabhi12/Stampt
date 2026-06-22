/* Phone bezel + screen. On narrow viewports the CSS drops the bezel and the
   screen fills the viewport (see index.css @media). `dark` tints the home bar
   for dark screens. */
export default function PhoneShell({ children, dark = false }) {
  return (
    <div className="studio">
      <div className="phone-outer">
        <div className="phone-screen">
          <div className="dynamic-island" />
          {children}
          <div className={`home-bar${dark ? ' is-dark' : ''}`} />
        </div>
      </div>
    </div>
  );
}
