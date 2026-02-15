const Contact = () => (
  <div className="bg-gray-50 min-h-screen py-20 px-6">
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
      <div className="bg-red-600 p-10 text-white md:w-1/3">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="mb-4">Kathmandu, Nepal<br/>Durbar Marg, 44600</p>
        <p>+977-01-444444</p>
        <p className="mt-10 opacity-70 italic">Namaste!</p>
      </div>
      <form className="p-10 md:w-2/3 space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Message Sent!"); }}>
        <div>
          <label className="block text-sm font-bold text-gray-700">Full Name</label>
          <input type="text" className="w-full mt-1 p-3 border-b-2 border-gray-200 focus:border-red-500 outline-none" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700">Email Address</label>
          <input type="email" className="w-full mt-1 p-3 border-b-2 border-gray-200 focus:border-red-500 outline-none" placeholder="john@example.com" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700">Message</label>
          <textarea className="w-full mt-1 p-3 border-b-2 border-gray-200 focus:border-red-500 outline-none" rows={4} placeholder="I want to visit Everest..."></textarea>
        </div>
        <button className="w-full bg-red-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transform transition active:scale-95">Send Inquiry</button>
      </form>
    </div>
  </div>
);

export default Contact;