import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users = [
    {
      img: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&auto=format&fit=crop',
      intro: '',
      color: 'royalblue',
      tag: 'React.js'
    },
    {
      img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop',
      intro: '',
      color: 'lightseagreen',
      tag: 'JavaScript'
    },
    {
      img: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800&auto=format&fit=crop',
      intro: '',
      color: 'orange',
      tag: 'HTML & CSS'
    },
    {
      img: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop',
      intro: '',
      color: 'deeppink',
      tag: 'Git & GitHub'
    },
    {
      img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop',
      intro: '',
      color: 'black',
      tag: 'Node.js'
    }
  ]

  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App