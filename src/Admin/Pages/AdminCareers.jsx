import React, { useState } from "react";
import { FaMapMarkerAlt, FaTrash, FaPlus, FaTimes, FaDownload } from "react-icons/fa";
import AdminHeader from "../Components/AdminHeader";
import AdminSidebar from "../Components/AdminSidebar";

function AdminCareers() {
  const [activeTab, setActiveTab] = useState("jobpost");
  const [showAddJobModal, setShowAddJobModal] = useState(false);

  return (
    <>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        
        <div className="col-span-4 min-h-screen bg-gray-100 px-6 py-8">
          {/* Title */}
          <h1 className="text-3xl font-semibold text-center mb-6">
            Career Management
          </h1>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setActiveTab("jobpost")}
              className={`px-6 py-2 font-medium border-b-2 ${
                activeTab === "jobpost"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600"
              }`}
            >
              Job Post
            </button>

            <button
              onClick={() => setActiveTab("applicants")}
              className={`px-6 py-2 font-medium border-b-2 ${
                activeTab === "applicants"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600"
              }`}
            >
              View Applicants
            </button>
          </div>

          {/* Job Post Tab Content */}
          {activeTab === "jobpost" && (
            <>
              {/* Search & Add Job */}
              <div className="flex justify-between items-center max-w-6xl mx-auto mb-8">
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Search By Title..."
                    className="w-72 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
                    Search
                  </button>
                </div>

                <button 
                  onClick={() => setShowAddJobModal(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-blue-700"
                >
                  Add Job <FaPlus />
                </button>
              </div>

              {/* Job Card */}
              <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-md p-6 relative mb-6">
                  <button className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-red-700">
                    Delete <FaTrash />
                  </button>

                  <h2 className="text-2xl font-semibold mb-2">
                    Frontend Developer
                  </h2>

                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <FaMapMarkerAlt />
                    <span>Kochi</span>
                  </div>

                  <p className="mb-2">
                    <span className="font-semibold">Job Type:</span>{" "}
                    <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">
                      Full Time
                    </span>
                  </p>

                  <p className="mb-1">
                    <span className="font-semibold">Salary:</span> 20000–30000/month
                  </p>

                  <p className="mb-1">
                    <span className="font-semibold">Qualification:</span> BSC CS
                  </p>

                  <p className="mb-3">
                    <span className="font-semibold">Experience:</span> 1–2 years
                  </p>

                  <p className="text-gray-700">
                    <span className="font-semibold">Description:</span>{" "}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum quae
                    vero asperiores itaque, iusto consectetur repellendus.
                  </p>
                </div>

                {/* Empty State */}
                <p className="text-center text-red-700 font-semibold mt-10">
                  No Job Openings...
                </p>
              </div>
            </>
          )}

          {/* View Applicants Tab Content */}
          {activeTab === "applicants" && (
            <div className="max-w-6xl mx-auto">
              {/* Applicants Table */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SLNo</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qualification</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">E-Mail</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cover Letter</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resume</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">1</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Software Tester</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Sijo Johnson</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">B.Tech</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">sijo@gmail.com</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">789456123</td>
                        <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit dolorebus veritatis natus dignissimos.
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800">
                            <FaDownload />
                            Resume
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Empty State for Applicants */}
                <div className="text-center py-10">
                  <p className="text-red-700 font-semibold">
                    No Applications Available...
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Job Modal */}
      {showAddJobModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">Add New Job</h2>
              <button 
                onClick={() => setShowAddJobModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes className="text-2xl" />
              </button>
            </div>

            {/* Modal Body - Add Job Form */}
            <div className="p-6">
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="Enter job title" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="Enter location" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md">
                      <option value="">Select job type</option>
                      <option value="fulltime">Full Time</option>
                      <option value="parttime">Part Time</option>
                      <option value="contract">Contract</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Salary</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="e.g., 20000-30000/month" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Qualification</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="Required qualification" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded-md" placeholder="e.g., 1-2 years" />
                  </div>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                  <textarea className="w-full p-2 border border-gray-300 rounded-md h-32" placeholder="Enter job description"></textarea>
                </div>
                
                <div className="mt-6 flex justify-end gap-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddJobModal(false)}
                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add Job
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminCareers;