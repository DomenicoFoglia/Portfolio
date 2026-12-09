import lampOn from '../assets/lamp-on.webp'
import lampOff from '../assets/lamp-off.webp'

type Props = {
    on: boolean
}

function Lamp({ on }: Props) {
    return (
        <span className={`lamp ${on ? 'is-on' : 'is-off'}`}>
            <img src={lampOff} alt="" width={22} height={32} className="lamp-img lamp-img-off" aria-hidden="true" />
            <img src={lampOn} alt="" width={22} height={32} className="lamp-img lamp-img-on" aria-hidden="true" />
        </span>
    )
}

export default Lamp