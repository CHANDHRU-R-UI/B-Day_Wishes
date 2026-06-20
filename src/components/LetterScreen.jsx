import './LetterScreen.css'

function LetterScreen({ onOpen }) {
  return (
    <div className="screen">
      <div className="letter-screen">
        <div className="letter-title">A LETTER, JUST FOR YOU</div>
        <div className="letter-subtitle">Tap the heart to unseal your message...</div>
        <div className="envelope" onClick={onOpen}>
          <div className="envelope-body">
            <div className="envelope-heart">♡</div>
            <div className="envelope-text">Tap to Open</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LetterScreen
