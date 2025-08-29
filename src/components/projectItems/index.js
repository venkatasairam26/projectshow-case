import './index.css'

const ProjectItems = props => {
  const {projectDetails} = props
  const {name, imgUrl} = projectDetails

  return (
    <li>
      <img src={imgUrl} alt={name} />
      <p>{name}</p>
    </li>
  )
}

export default ProjectItems
