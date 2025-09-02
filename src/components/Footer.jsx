import { TextLoop } from './core/text-loop'

const Footer = () => {
  return (
    <footer>
      <div className="max-w-2xl mx-auto px-6 pb-16">
        <hr className="border-zinc-700 mb-4" />
        <div className="flex justify-between items-center">
          <p className="text-base text-zinc-400">
            © 2025, Mateus Bolsoni
          </p>
          <TextLoop className="text-base text-zinc-400">
            <span>Based in Portugal</span>
            <span>Online Worldwide</span>
          </TextLoop>
        </div>
      </div>
    </footer>
  )
}

export default Footer