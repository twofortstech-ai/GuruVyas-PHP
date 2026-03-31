import { useState, useEffect } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Lock, LogOut, Users, Phone, Mail, Calendar, RefreshCw } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const statusColors = {
  new: 'bg-blue-100 text-blue-800',
  contacted: 'bg-yellow-100 text-yellow-800',
  converted: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-800',
};

export const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedToken = localStorage.getItem('adminToken');
    if (savedToken) {
      setToken(savedToken);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn && token) {
      fetchLeads();
    }
  }, [isLoggedIn, token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${API}/admin/login`, { password });
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('adminToken', response.data.token);
        setIsLoggedIn(true);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setToken('');
    localStorage.removeItem('adminToken');
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/admin/leads`, {
        headers: { 'X-Admin-Token': token }
      });
      setLeads(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      }
      setError('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStatus = async (leadId, newStatus) => {
    try {
      await axios.put(`${API}/admin/leads/${leadId}/status`, 
        { status: newStatus },
        { headers: { 'X-Admin-Token': token } }
      );
      fetchLeads();
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const filteredLeads = filter === 'all' 
    ? leads 
    : leads.filter(lead => lead.status === filter);

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    converted: leads.filter(l => l.status === 'converted').length,
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6" data-testid="admin-login-page">
        <Card className="w-full max-w-md p-8 bg-white border border-[#E2E8F0]">
          <div className="text-center mb-8">
            <div className="bg-[#005EAA]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="h-8 w-8 text-[#005EAA]" />
            </div>
            <h1 className="text-2xl font-sans font-bold text-[#1A1A1A]">Admin Login</h1>
            <p className="font-serif text-[#475569] mt-2">Enter password to access lead management</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Label htmlFor="password" className="font-sans font-medium">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="mt-2"
                data-testid="admin-password-input"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-sm text-sm font-sans">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full bg-[#005EAA] text-white font-sans font-semibold py-3"
              disabled={loading}
              data-testid="admin-login-btn"
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="admin-dashboard">
      {/* Header */}
      <header className="bg-white border-b border-[#E2E8F0] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-sans font-bold text-[#1A1A1A]">Lead Management Dashboard</h1>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="flex items-center space-x-2"
            data-testid="admin-logout-btn"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 bg-white border border-[#E2E8F0]">
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-[#005EAA]" />
              <div>
                <p className="text-2xl font-sans font-bold text-[#1A1A1A]">{stats.total}</p>
                <p className="text-sm font-sans text-[#475569]">Total Leads</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-white border border-[#E2E8F0]">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">{stats.new}</span>
              </div>
              <div>
                <p className="text-lg font-sans font-bold text-[#1A1A1A]">New</p>
                <p className="text-sm font-sans text-[#475569]">Pending</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-white border border-[#E2E8F0]">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-bold">{stats.contacted}</span>
              </div>
              <div>
                <p className="text-lg font-sans font-bold text-[#1A1A1A]">Contacted</p>
                <p className="text-sm font-sans text-[#475569]">In Progress</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-white border border-[#E2E8F0]">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold">{stats.converted}</span>
              </div>
              <div>
                <p className="text-lg font-sans font-bold text-[#1A1A1A]">Converted</p>
                <p className="text-sm font-sans text-[#475569]">Success</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters & Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Label className="font-sans font-medium">Filter:</Label>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-40" data-testid="filter-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Leads</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="converted">Converted</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button 
            variant="outline" 
            onClick={fetchLeads}
            className="flex items-center space-x-2"
            data-testid="refresh-btn"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </Button>
        </div>

        {/* Leads Table */}
        <Card className="bg-white border border-[#E2E8F0] overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <RefreshCw className="h-8 w-8 text-[#005EAA] animate-spin mx-auto mb-2" />
              <p className="font-sans text-[#475569]">Loading leads...</p>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="p-8 text-center">
              <Users className="h-12 w-12 text-[#E2E8F0] mx-auto mb-2" />
              <p className="font-sans text-[#475569]">No leads found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAFC]">
                    <TableHead className="font-sans font-bold">Name</TableHead>
                    <TableHead className="font-sans font-bold">Contact</TableHead>
                    <TableHead className="font-sans font-bold">Grade</TableHead>
                    <TableHead className="font-sans font-bold">Interest</TableHead>
                    <TableHead className="font-sans font-bold">Date</TableHead>
                    <TableHead className="font-sans font-bold">Status</TableHead>
                    <TableHead className="font-sans font-bold">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => (
                    <TableRow key={lead.id} data-testid={`lead-row-${lead.id}`}>
                      <TableCell>
                        <p className="font-sans font-semibold text-[#1A1A1A]">{lead.name}</p>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="flex items-center space-x-1 text-sm">
                            <Phone className="h-3 w-3 text-[#475569]" />
                            <span>{lead.phone}</span>
                          </p>
                          <p className="flex items-center space-x-1 text-sm text-[#475569]">
                            <Mail className="h-3 w-3" />
                            <span>{lead.email}</span>
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="font-sans text-sm">{lead.grade}</TableCell>
                      <TableCell className="font-sans text-sm">{lead.area_of_interest}</TableCell>
                      <TableCell>
                        <p className="flex items-center space-x-1 text-sm text-[#475569]">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(lead.created_at).toLocaleDateString()}</span>
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[lead.status]}>
                          {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select 
                          value={lead.status} 
                          onValueChange={(value) => updateLeadStatus(lead.id, value)}
                        >
                          <SelectTrigger className="w-32 h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="contacted">Contacted</SelectItem>
                            <SelectItem value="converted">Converted</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};
