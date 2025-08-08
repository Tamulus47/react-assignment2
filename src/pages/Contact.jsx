import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

export default function Contact() {
    return (
        <div className="portfolio py-10 min-h-screen bg-white">
            <div className="container mx-auto px-60 flex flex-col items-center">
                <h2 className="font-bold text-3xl text-[#2c3e50] mb-4 text-center">CONTACT SECTION</h2>

                <div className="flex items-center justify-center my-4 w-full">
                    <span className="inline-block w-20 h-1 bg-[#2c3e50]"></span>
                    <FontAwesomeIcon icon={faStar} className="text-[#2c3e50] mx-4 text-l" />
                    <span className="inline-block w-20 h-1 bg-[#2c3e50]"></span>
                </div>

                <form className='w-full'>
                    <div className="grid grid-cols-1 gap-6 mb-6">
                        <input type="text" name="userName" placeholder="userName" className="border-0 border-b border-gray-400 focus:outline-none py-3"/>
                        <input type="text" name="userAge" placeholder="userAge" className="border-0 border-b border-gray-400 focus:outline-none py-3"/>
                        <input type="email" name="userEmail" placeholder="userEmail" className="border-0 border-b border-gray-400 focus:outline-none py-3"/>
                        <input type="password" name="userPassword" placeholder="userPassword" className="border-0 border-b border-gray-400 focus:outline-none py-3"/>
                    </div>

                    <input className="bg-[#1abc9c] text-white font-semibold py-2 px-3 rounded cursor-pointer" type="submit" value="Send Message" />
                </form>
            </div>
        </div>
    );
}
