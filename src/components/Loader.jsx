import './Loader.css'

function Loader({ visible }) {
  return (
    <div className={`intro ${visible ? '' : 'intro--out'}`}>
      {/* Orbiting rings */}
      <div className="intro__ring intro__ring--1" />
      <div className="intro__ring intro__ring--2" />
      <div className="intro__ring intro__ring--3" />

      <div className="intro__center">
        <div className="intro__logo">
          <span className="intro__lt">&lt;</span>
          <span className="intro__letter">R</span>
          <span className="intro__lt">/&gt;</span>
        </div>
        <div className="intro__bar">
          <div className="intro__bar-fill" />
        </div>
        <p className="intro__text">Loading portfolio</p>
      </div>
    </div>
  )
}

export default Loader
