import './MeshBackground.css'

function MeshBackground() {
  return (
    <div className="mesh-bg">
      <div className="mesh-bg__blur">
        <div className="mesh-bg__blob mesh-bg__blob--1" />
        <div className="mesh-bg__blob mesh-bg__blob--2" />
        <div className="mesh-bg__blob mesh-bg__blob--3" />
        <div className="mesh-bg__blob mesh-bg__blob--4" />
      </div>
      <div className="mesh-bg__noise" />
    </div>
  )
}

export default MeshBackground
