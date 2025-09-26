const Course = ({course}) => {
  return (
    <>
    <Header course={course}/>
    <Content parts={course.parts}/>
    <Total total={course.parts}/>
    </>
  )
}

const Header = ({course}) => <h1>{course.name}</h1>

const Content = ({parts}) => {
  return (
  <>
    {parts.map(part => <Part key={part.id} part={part}/>)}
  </> 
  )
}

const Part = ({part}) => {
  return (
  <p>
    {part.name} {part.exercises}
  </p>
  )
}

const Total = ({total}) => {
const sum = total.reduce((acc, val) => acc + val.exercises,0) 
  return (
    <strong>Total of exercises {sum}</strong>
  )
}

export default Course