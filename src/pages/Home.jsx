import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import avatar from '../assets/images/avataaars.svg';

export default function Home() {
    return (
        <div className="h-screen bg-[#1abc9c] flex items-center justify-center text-center">
            <div>
                <img src={avatar} alt="Avatar" className="w-3/4 mx-auto mb-6" />

                <h1 className="text-white font-bold text-4xl md:text-5xl">START FRAMEWORK</h1>

                <div className="flex items-center justify-center my-4">
                    <span className="inline-block w-2/12 h-1 bg-white"></span>
                    <FontAwesomeIcon icon={faStar} className="text-white mx-4 text-xl" />
                    <span className="inline-block w-2/12 h-1 bg-white"></span>
                </div>

                <span className="text-white text-sm block">Graphic Artist - Web Designer - Illustrator</span>
            </div>
        </div>
    );
}
