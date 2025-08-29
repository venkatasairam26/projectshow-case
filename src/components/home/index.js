import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import NavBar from '../navbar'
import ProjectItems from '../projectItems'

import './index.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const apiStatusContext = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'PROGRESS',
  failure: 'FAILURE',
}
const Home = () => {
  const [category, setCategory] = useState(categoriesList[0].id)
  const [apiResponse, setApiResponse] = useState({
    apiStatus: apiStatusContext.inProgress,
    apiData: null,
    errorMsg: null,
  })

  const getApiResponse = async () => {
    const url = `https://apis.ccbp.in/ps/projects?category=${category}`

    const response = await fetch(url, {
      method: 'GET',
    })
    const data = await response.json()

    console.log(data)
    if (response.ok) {
      const updatedData = data.projects.map(each => ({
        id: each.id,
        name: each.name,
        imgUrl: each.image_url,
      }))
      setApiResponse({
        apiStatus: apiStatusContext.success,
        apiData: updatedData,
        errorMsg: null,
      })
    } else {
      setApiResponse({
        apiStatus: apiStatusContext.failure,
        data: null,
        errorMsg: data.error,
      })
    }
  }

  useEffect(() => {
    getApiResponse()
  }, [category])

  const changeCategory = e => {
    setCategory(e.target.value)
  }

  const renderContent = () => {
    const {apiStatus} = apiResponse
    switch (apiStatus) {
      case apiStatusContext.success:
        return (
          <ul className="projects-list">
            {apiResponse.apiData.map(each => (
              <ProjectItems projectDetails={each} key={each.id} />
            ))}
          </ul>
        )

      case apiStatusContext.inprogress:
        return (
          <div className="loader-container" data-testid="loader">
            <Loader type="TailSpin" color="#328af2" height="50" width="50" />
          </div>
        )

      case apiStatusContext.failure:
        return (
          <div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
              alt="failure view"
            />
            <h1>Oops! Something Went Wrong</h1>
            <p>We cannot seem to find the page you are looking for</p>
            <button type="button" onClick={getApiResponse()}>
              Retry
            </button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="home">
      <NavBar />
      <select value={category} onChange={changeCategory}>
        {categoriesList.map(each => (
          <option value={each.id}>{each.displayText}</option>
        ))}
      </select>
      {renderContent()}
    </div>
  )
}

export default Home
