import HeroImg from '../../assets/hero-picture.jpg'
import './styles/home.css'

function Home() {
    return (
        <>
            <div className="image-container">
                <img
                    src={HeroImg}
                    alt="Kantor Records"
                    className="hero-img"
                    // style={{ height: 'auto', width: '100%' }}
                />
            </div>

            <div className="scroll-background-placeHolder">
                <h1>This is Home page</h1>
            </div>
        </>
    )
}

export default Home