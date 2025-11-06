'use client'

import { useState } from 'react'
import { Send, Users, TrendingUp, CheckCircle, Clock, XCircle, Plus, Trash2, Edit2 } from 'lucide-react'

interface Contact {
  id: string
  name: string
  title: string
  company: string
  profileUrl: string
  status: 'pending' | 'sent' | 'responded' | 'rejected'
  sentAt?: Date
  respondedAt?: Date
}

interface Campaign {
  id: string
  name: string
  messageTemplate: string
  contacts: Contact[]
  createdAt: Date
}

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Sales Outreach Q1',
      messageTemplate: 'Hi {name}, I noticed your work at {company} and would love to connect...',
      contacts: [
        {
          id: '1',
          name: 'John Smith',
          title: 'VP of Sales',
          company: 'TechCorp',
          profileUrl: 'linkedin.com/in/johnsmith',
          status: 'sent',
          sentAt: new Date('2025-01-15')
        },
        {
          id: '2',
          name: 'Sarah Johnson',
          title: 'Marketing Director',
          company: 'InnovateCo',
          profileUrl: 'linkedin.com/in/sarahjohnson',
          status: 'responded',
          sentAt: new Date('2025-01-14'),
          respondedAt: new Date('2025-01-16')
        },
        {
          id: '3',
          name: 'Mike Chen',
          title: 'Product Manager',
          company: 'StartupXYZ',
          profileUrl: 'linkedin.com/in/mikechen',
          status: 'pending'
        }
      ],
      createdAt: new Date('2025-01-10')
    }
  ])

  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(campaigns[0] || null)
  const [showNewCampaign, setShowNewCampaign] = useState(false)
  const [showNewContact, setShowNewContact] = useState(false)

  const [newCampaignName, setNewCampaignName] = useState('')
  const [newCampaignMessage, setNewCampaignMessage] = useState('')

  const [newContactName, setNewContactName] = useState('')
  const [newContactTitle, setNewContactTitle] = useState('')
  const [newContactCompany, setNewContactCompany] = useState('')
  const [newContactUrl, setNewContactUrl] = useState('')

  const getStats = (campaign: Campaign) => {
    const total = campaign.contacts.length
    const sent = campaign.contacts.filter(c => c.status === 'sent' || c.status === 'responded').length
    const responded = campaign.contacts.filter(c => c.status === 'responded').length
    const pending = campaign.contacts.filter(c => c.status === 'pending').length

    return { total, sent, responded, pending, responseRate: total > 0 ? Math.round((responded / sent) * 100) || 0 : 0 }
  }

  const createCampaign = () => {
    if (!newCampaignName || !newCampaignMessage) return

    const newCampaign: Campaign = {
      id: Date.now().toString(),
      name: newCampaignName,
      messageTemplate: newCampaignMessage,
      contacts: [],
      createdAt: new Date()
    }

    setCampaigns([...campaigns, newCampaign])
    setSelectedCampaign(newCampaign)
    setNewCampaignName('')
    setNewCampaignMessage('')
    setShowNewCampaign(false)
  }

  const addContact = () => {
    if (!selectedCampaign || !newContactName || !newContactTitle || !newContactCompany || !newContactUrl) return

    const newContact: Contact = {
      id: Date.now().toString(),
      name: newContactName,
      title: newContactTitle,
      company: newContactCompany,
      profileUrl: newContactUrl,
      status: 'pending'
    }

    const updatedCampaign = {
      ...selectedCampaign,
      contacts: [...selectedCampaign.contacts, newContact]
    }

    setCampaigns(campaigns.map(c => c.id === selectedCampaign.id ? updatedCampaign : c))
    setSelectedCampaign(updatedCampaign)
    setNewContactName('')
    setNewContactTitle('')
    setNewContactCompany('')
    setNewContactUrl('')
    setShowNewContact(false)
  }

  const sendMessages = () => {
    if (!selectedCampaign) return

    const updatedContacts = selectedCampaign.contacts.map(contact => {
      if (contact.status === 'pending') {
        return {
          ...contact,
          status: 'sent' as const,
          sentAt: new Date()
        }
      }
      return contact
    })

    const updatedCampaign = {
      ...selectedCampaign,
      contacts: updatedContacts
    }

    setCampaigns(campaigns.map(c => c.id === selectedCampaign.id ? updatedCampaign : c))
    setSelectedCampaign(updatedCampaign)
  }

  const deleteContact = (contactId: string) => {
    if (!selectedCampaign) return

    const updatedCampaign = {
      ...selectedCampaign,
      contacts: selectedCampaign.contacts.filter(c => c.id !== contactId)
    }

    setCampaigns(campaigns.map(c => c.id === selectedCampaign.id ? updatedCampaign : c))
    setSelectedCampaign(updatedCampaign)
  }

  const deleteCampaign = (campaignId: string) => {
    const updatedCampaigns = campaigns.filter(c => c.id !== campaignId)
    setCampaigns(updatedCampaigns)
    if (selectedCampaign?.id === campaignId) {
      setSelectedCampaign(updatedCampaigns[0] || null)
    }
  }

  const stats = selectedCampaign ? getStats(selectedCampaign) : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Send className="text-white" size={28} />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">LinkedIn Outreach Automation</h1>
          </div>
          <p className="text-gray-600 ml-14">Manage and track your LinkedIn connection campaigns</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Campaigns Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Campaigns</h2>
                <button
                  onClick={() => setShowNewCampaign(true)}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <Plus size={20} />
                </button>
              </div>

              <div className="space-y-2">
                {campaigns.map(campaign => (
                  <div
                    key={campaign.id}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      selectedCampaign?.id === campaign.id
                        ? 'bg-blue-100 border-2 border-blue-600'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div onClick={() => setSelectedCampaign(campaign)} className="flex-1">
                        <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                        <p className="text-sm text-gray-600">{campaign.contacts.length} contacts</p>
                      </div>
                      <button
                        onClick={() => deleteCampaign(campaign.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {showNewCampaign && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New Campaign</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Name</label>
                    <input
                      type="text"
                      value={newCampaignName}
                      onChange={(e) => setNewCampaignName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="e.g., Sales Outreach Q1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message Template</label>
                    <textarea
                      value={newCampaignMessage}
                      onChange={(e) => setNewCampaignMessage(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent h-32"
                      placeholder="Use {name}, {title}, {company} for personalization"
                    />
                    <p className="text-sm text-gray-500 mt-1">Tip: Use variables like {'{name}'}, {'{title}'}, {'{company}'} for personalization</p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={createCampaign}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      Create Campaign
                    </button>
                    <button
                      onClick={() => setShowNewCampaign(false)}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {selectedCampaign && (
              <>
                {/* Stats */}
                {stats && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <Users className="text-blue-600" size={24} />
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">Total Contacts</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-yellow-100 p-3 rounded-lg">
                          <Clock className="text-yellow-600" size={24} />
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">Pending</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-3 rounded-lg">
                          <CheckCircle className="text-green-600" size={24} />
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">Responded</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.responded}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-purple-100 p-3 rounded-lg">
                          <TrendingUp className="text-purple-600" size={24} />
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">Response Rate</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.responseRate}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Campaign Details */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedCampaign.name}</h2>
                    <button
                      onClick={sendMessages}
                      disabled={!selectedCampaign.contacts.some(c => c.status === 'pending')}
                      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
                        selectedCampaign.contacts.some(c => c.status === 'pending')
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <Send size={20} />
                      Send Pending Messages
                    </button>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Message Template</h3>
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedCampaign.messageTemplate}</p>
                  </div>

                  {/* Contacts */}
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Contacts</h3>
                    <button
                      onClick={() => setShowNewContact(true)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2"
                    >
                      <Plus size={20} />
                      Add Contact
                    </button>
                  </div>

                  {showNewContact && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-gray-900 mb-3">New Contact</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                        <input
                          type="text"
                          value={newContactName}
                          onChange={(e) => setNewContactName(e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="Name"
                        />
                        <input
                          type="text"
                          value={newContactTitle}
                          onChange={(e) => setNewContactTitle(e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="Title"
                        />
                        <input
                          type="text"
                          value={newContactCompany}
                          onChange={(e) => setNewContactCompany(e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="Company"
                        />
                        <input
                          type="text"
                          value={newContactUrl}
                          onChange={(e) => setNewContactUrl(e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="LinkedIn Profile URL"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={addContact}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                        >
                          Add
                        </button>
                        <button
                          onClick={() => setShowNewContact(false)}
                          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {selectedCampaign.contacts.map(contact => (
                      <div key={contact.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{contact.name}</h4>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                contact.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                contact.status === 'sent' ? 'bg-blue-100 text-blue-700' :
                                contact.status === 'responded' ? 'bg-green-100 text-green-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                              </span>
                            </div>
                            <p className="text-gray-600">{contact.title} at {contact.company}</p>
                            <p className="text-sm text-blue-600 mt-1">{contact.profileUrl}</p>
                            {contact.sentAt && (
                              <p className="text-xs text-gray-500 mt-1">
                                Sent: {contact.sentAt.toLocaleDateString()}
                              </p>
                            )}
                            {contact.respondedAt && (
                              <p className="text-xs text-gray-500">
                                Responded: {contact.respondedAt.toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => deleteContact(contact.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}

                    {selectedCampaign.contacts.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <Users size={48} className="mx-auto mb-3 opacity-50" />
                        <p>No contacts yet. Add your first contact to get started.</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {!selectedCampaign && !showNewCampaign && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <Send size={64} className="mx-auto mb-4 text-gray-300" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">No Campaign Selected</h2>
                <p className="text-gray-600 mb-6">Create a new campaign or select one from the sidebar to get started</p>
                <button
                  onClick={() => setShowNewCampaign(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Create Your First Campaign
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
