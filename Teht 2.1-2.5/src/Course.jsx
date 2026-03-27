const Course = (props) =>{
  console.log(props.course.parts[0]);
  return (
    <>
    <Header course={props.course.name}/>
    <Content parts={props.course.parts}/>
    </>
  )
}

const Header = (head) =>{
  return(
    <h1>
      {head.course}
    </h1>
  )
}

const Content = (props) =>{
  return(
    <div>
      <Part parts={props.parts}/>
      <Total parts={props.parts}/>
    </div>
  )
}

const Total = (props) =>{
  const initialValue = 0;
  const total = props.parts.reduce(
  (accumulator, currentValue) => accumulator + currentValue.exercises,
  initialValue,
);

  return(
    <p>
      Number of exercises {total}
    </p>
  )
}

const Part = (props) =>{
  return(
    <>
    {props.parts.map(part =>
          <p key={part.id}>
            {part.name} {part.exercises}
          </p>
        )
    }
    </>
  )
}

export default Course