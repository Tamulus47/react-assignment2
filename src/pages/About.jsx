import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

export default function About() {
    return (
        <div className="h-screen bg-[#1abc9c] flex items-center justify-center">
            <div className="container mx-auto px-60">
                <div className="text-center mb-6">
                    <h1 className="text-white font-bold text-4xl">ABOUT COMPONENT</h1>

                    <div className="flex items-center justify-center my-4">
                        <span className="inline-block w-1/12 h-1 bg-white"></span>
                        <FontAwesomeIcon icon={faStar} className="text-white mx-4 text-l" />
                        <span className="inline-block w-1/12 h-1 bg-white"></span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div>
                        <p className="text-white">
                            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                    <div>
                        <p className="text-white">
                            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
