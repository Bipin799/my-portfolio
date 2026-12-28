import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// third-party
import { MainCard } from '@/components/MainCard';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Order, OrderStatus } from '@/features/order/types';
import { fetchOrders } from '@/store/slices/order-slice';
import { AppDispatch, RootState } from '@/store/store';
import { cn } from 'cn';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DollarSign,
  ShoppingCart,
  CheckCircle2,
  Clock,
  Search,
  Download,
  RefreshCw,
  Eye,
  X,
  TrendingUp,
  Filter,
  ArrowUpDown,
  User,
  Calendar,
  Mail,
  CreditCard,
} from 'lucide-react';

export function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { orders, loading, error } = useSelector((state: RootState) => state.order);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  // Derived Business Statistics
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce(
      (sum, o) => sum + (o.status !== 'Cancelled' ? o.total : 0),
      0
    );
    const completed = orders.filter((o) => o.status === 'Completed').length;
    const processing = orders.filter(
      (o) => o.status === 'Processing' || o.status === 'Pending'
    ).length;
    const cancelled = orders.filter((o) => o.status === 'Cancelled').length;

    return {
      revenue: totalRevenue,
      totalOrders: orders.length,
      completed,
      processing,
      cancelled,
    };
  }, [orders]);

  // Filtered & Sorted Orders
  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const matchesStatus = selectedStatus === 'All' ? true : order.status === selectedStatus;
        const query = searchQuery.toLowerCase().trim();
        const matchesQuery =
          !query ||
          order.id.toLowerCase().includes(query) ||
          order.customerName.toLowerCase().includes(query) ||
          order.customerEmail.toLowerCase().includes(query);
        return matchesStatus && matchesQuery;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      });
  }, [orders, selectedStatus, searchQuery, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage]);

  const handleExportCSV = () => {
    const headers = 'Order ID,Customer,Email,Date,Total,Status\n';
    const rows = filteredOrders
      .map(
        (o) =>
          `"${o.id}","${o.customerName}","${o.customerEmail}","${o.date}","$${o.total.toFixed(2)}","${o.status}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders-export-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="success">Completed</Badge>;
      case 'Processing':
        return <Badge variant="default">Processing</Badge>;
      case 'Pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'Cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const statusTabs: { label: string; count: number }[] = [
    { label: 'All', count: orders.length },
    { label: 'Completed', count: stats.completed },
    { label: 'Processing', count: orders.filter((o) => o.status === 'Processing').length },
    { label: 'Pending', count: orders.filter((o) => o.status === 'Pending').length },
    { label: 'Cancelled', count: stats.cancelled },
  ];

  return (
    <MainCard className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-heading tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time transaction tracking, customer insights, and store performance.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => dispatch(fetchOrders())}
            disabled={loading}
            className="gap-2 rounded-xl text-xs font-semibold"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', loading && 'animate-spin')} />
            Refresh
          </Button>

          <Button
            variant="gradient"
            size="sm"
            onClick={handleExportCSV}
            className="gap-2 rounded-xl text-xs font-semibold shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            title: 'Total Revenue',
            value: `$${stats.revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            desc: '+18.4% from last month',
            icon: <DollarSign className="w-5 h-5 text-emerald-500" />,
            trend: true,
          },
          {
            title: 'Total Orders',
            value: stats.totalOrders.toString(),
            desc: '+8.2% order volume',
            icon: <ShoppingCart className="w-5 h-5 text-primary" />,
            trend: true,
          },
          {
            title: 'Fulfilled Orders',
            value: stats.completed.toString(),
            desc: '94% fulfillment rate',
            icon: <CheckCircle2 className="w-5 h-5 text-teal-500" />,
            trend: true,
          },
          {
            title: 'In Progress',
            value: stats.processing.toString(),
            desc: 'Needs processing attention',
            icon: <Clock className="w-5 h-5 text-amber-500" />,
            trend: false,
          },
        ].map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            <Card className="glass-card glass-card-hover border-border/70 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {card.title}
                </span>
                <div className="p-2 rounded-xl bg-muted/60">{card.icon}</div>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-heading mb-1.5">
                {card.value}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                {card.trend && <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />}
                <span>{card.desc}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filter & Search Toolbar */}
      <Card className="glass-card border-border/70 p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Status Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-muted/40 p-1 rounded-xl w-fit">
            {statusTabs.map((tab) => {
              const active = selectedStatus === tab.label;
              return (
                <button
                  key={tab.label}
                  onClick={() => {
                    setSelectedStatus(tab.label);
                    setCurrentPage(1);
                  }}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                    active
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      'text-[10px] px-1.5 py-0.2 rounded-full',
                      active
                        ? 'bg-primary text-primary-foreground font-bold'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
              <Input
                placeholder="Search orders, customers..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 h-9 text-xs rounded-xl"
              />
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="h-9 px-3 rounded-xl gap-1.5 text-xs shrink-0"
              title={`Sort by Date: ${sortOrder === 'desc' ? 'Newest first' : 'Oldest first'}`}
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="hidden sm:inline">{sortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
            </Button>
          </div>
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="flex items-center justify-center p-16">
            <RefreshCw className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="p-4 rounded-xl bg-destructive/15 text-destructive text-sm font-medium">
            {error}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Filter className="w-10 h-10 text-muted-foreground/50 mx-auto" />
            <h3 className="font-heading font-bold text-lg">No orders found</h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              No transactions match your current search or filter criteria. Try resetting your
              filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery('');
                setSelectedStatus('All');
              }}
              className="rounded-xl text-xs"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="rounded-xl border border-border/60 overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="font-bold text-xs">Order ID</TableHead>
                  <TableHead className="font-bold text-xs">Customer</TableHead>
                  <TableHead className="font-bold text-xs">Date</TableHead>
                  <TableHead className="font-bold text-xs text-right">Amount</TableHead>
                  <TableHead className="font-bold text-xs text-center">Status</TableHead>
                  <TableHead className="font-bold text-xs text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedOrders.map((order) => (
                  <TableRow
                    key={order.id}
                    className="hover:bg-muted/40 transition-colors cursor-pointer group"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <TableCell className="font-mono text-xs font-semibold text-primary">
                      {order.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                            {order.customerName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-xs text-foreground">
                            {order.customerName}
                          </div>
                          <div className="text-[11px] text-muted-foreground">
                            {order.customerEmail}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {new Date(order.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </TableCell>
                    <TableCell className="text-right font-bold text-xs">
                      ${order.total.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">{getStatusBadge(order.status)}</TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order);
                        }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination Bar */}
        {filteredOrders.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-muted-foreground">
            <div>
              Showing{' '}
              <span className="font-semibold text-foreground">
                {(currentPage - 1) * itemsPerPage + 1}
              </span>{' '}
              to{' '}
              <span className="font-semibold text-foreground">
                {Math.min(currentPage * itemsPerPage, filteredOrders.length)}
              </span>{' '}
              of <span className="font-semibold text-foreground">{filteredOrders.length}</span>{' '}
              entries
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="h-8 px-3 rounded-lg text-xs"
              >
                Previous
              </Button>

              <div className="px-2 font-semibold text-foreground">
                Page {currentPage} of {totalPages}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="h-8 px-3 rounded-lg text-xs"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Order Details Modal Dialog */}
      <AnimatePresence>
        {selectedOrder && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl">Order Summary</h3>
                  <p className="text-xs text-muted-foreground font-mono">{selectedOrder.id}</p>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-medium">Order Status</span>
                  {getStatusBadge(selectedOrder.status)}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-medium">Customer</span>
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs font-semibold">{selectedOrder.customerName}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-medium">Email Address</span>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs font-mono">{selectedOrder.customerEmail}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-medium">Date Placed</span>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs">
                      {new Date(selectedOrder.date).toLocaleString('en-US')}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border border-border/70 flex items-center justify-between mt-4">
                  <span className="text-sm font-bold font-heading">Total Billed</span>
                  <span className="text-xl font-extrabold font-heading text-primary">
                    ${selectedOrder.total.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedOrder(null)}
                    className="rounded-xl"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MainCard>
  );
}

export default Dashboard;
