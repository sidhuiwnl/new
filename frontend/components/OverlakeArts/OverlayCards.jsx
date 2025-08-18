
import styles from './page.module.css'
import { projects } from "../../lib/data.js"
import Card from './Card.jsx';

export default function OverlayCards() {
  return (
    <main className={`${styles.main} p-10 shadow-lg`}>
      {
        projects.map( (project, i) => {
          return <Card key={`p_${i}`} {...project} i={i}/>
        })
      }
    </main>
  )
}