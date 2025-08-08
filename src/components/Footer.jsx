import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faGlobe } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
    return (
        <footer className='text-white'>
            <div className="bg-[#2c3e50] py-10 text-center">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:justify-between md:text-left gap-10">
                        <div className="flex-1 text-center">
                            <h3 className="text-xl font-semibold mb-2">LOCATION</h3>
                            <p>2215 John Daniel Drive</p>
                            <p>Clark, MO 65243</p>
                        </div>

                        <div className="flex-1 text-center">
                            <h3 className="text-xl font-semibold mb-2">AROUND THE WEB</h3>
                            <div className="flex justify-center items-center gap-3 mt-3">
                                <FontAwesomeIcon icon={faFacebook} className="border-1 p-2 rounded-full" />
                                <FontAwesomeIcon icon={faTwitter} className="border-1 p-2 rounded-full" />
                                <FontAwesomeIcon icon={faLinkedin} className="border-1 p-2 rounded-full" />
                                <FontAwesomeIcon icon={faGlobe} className="border-1 p-2 rounded-full" />
                            </div>
                        </div>

                        <div className="flex-1 text-center">
                            <h3 className="text-xl font-semibold mb-2">ABOUT FREELANCER</h3>
                            <p className="px-2 ">Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#1a252f] py-4">
                <div className="text-center">
                    <p className="m-0">Copyright © Your Website 2021</p>
                </div>
            </div>
        </footer>
    );
}
