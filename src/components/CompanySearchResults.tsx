import { useEffect, useState } from "react"
import { Container, Row, Col } from "react-bootstrap"
import { useParams } from "react-router-dom"

interface Job {
  _id: string
  title: string
  company_name: string
}

const CompanySearchResults = () => {
  const [jobs, setJobs] = useState<Job[]>([])
  const params = useParams()

  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await fetch(
          "https://strive-benchmark.herokuapp.com/api/jobs?company=" + params.company
        )
        if (response.ok) {
          const { data } = await response.json()
          setJobs(data)
        } else {
          alert("Error fetching results")
        }
      } catch (error) {
        console.log(error)
      }
    }
    getJobs()
  }, [params.company])

  return (
    <Container>
      <Row>
        <Col className="my-3">
          <h1 className="display-4">Job posting for: {params.company}</h1>
          {jobs.map((job) => (
            <div key={job._id} className="mb-2">
              <p>{job.title}</p>
            </div>
          ))}
        </Col>
      </Row>
    </Container>
  )
}

export default CompanySearchResults