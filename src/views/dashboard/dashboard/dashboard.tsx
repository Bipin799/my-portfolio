import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// projects-imports
import { MainCard } from '../../../components/MainCard';
import { fetchOrders } from '../../../store/slices/order-slice';
import { AppDispatch, RootState } from '../../../store/store';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'success';
    case 'Processing':
      return 'primary';
    case 'Pending':
      return 'warning';
    case 'Cancelled':
      return 'error';
    default:
      return 'default';
  }
};

const MotionCard = motion(Card);
const MotionTableRow = motion(TableRow);

//--------------------- Dashboard ---------------------

export function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { orders, loading, error } = useSelector((state: RootState) => state.order);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.status !== 'Cancelled' ? order.total : 0),
    0
  );
  const activeOrders = orders.filter(
    (o) => o.status === 'Processing' || o.status === 'Pending'
  ).length;
  const completedOrders = orders.filter((o) => o.status === 'Completed').length;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <MainCard
      sx={{
        flexGrow: 1,
        p: { xs: 2, md: 4 },
        bgcolor: 'background.default',
        minHeight: '100vh',
        borderRadius: 3,
      }}
    >
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: 'text.primary' }}>
        Order Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { title: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, color: 'success.main' },
          { title: 'Active Orders', value: activeOrders, color: 'primary.main' },
          { title: 'Completed Orders', value: completedOrders, color: 'secondary.main' },
        ].map((stat, index) => (
          <Grid size={{ xs: 12, sm: 4 }} key={stat.title}>
            <MotionCard
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1, duration: 0.5 }}
              variants={cardVariants}
              sx={{ borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.05)' }}
            >
              <CardContent>
                <Typography
                  color="textSecondary"
                  gutterBottom
                  variant="subtitle2"
                  sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
                >
                  {stat.title}
                </Typography>
                <Typography variant="h3" sx={{ color: stat.color, fontWeight: 'bold' }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </MotionCard>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" sx={{ mb: 3, fontWeight: '600', color: 'text.primary' }}>
        Recent Orders
      </Typography>

      {loading ? (
        <Stack direction="row" sx={{ justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Stack>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <TableContainer
          component={Paper}
          sx={{ borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.05)' }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="orders table">
            <TableHead sx={{ bgcolor: 'background.paper' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Order ID</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                  Amount
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                  Status
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order, index) => (
                <MotionTableRow
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                  sx={{
                    '&:last-child td, &:last-child th': { border: 0 },
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  <TableCell component="th" scope="row" sx={{ fontWeight: '500' }}>
                    {order.id}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{order.customerName}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      {order.customerEmail}
                    </Typography>
                  </TableCell>
                  <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: '600' }}>
                    ${order.total.toFixed(2)}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={order.status}
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      color={getStatusColor(order.status) as any}
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                </MotionTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </MainCard>
  );
}

export default Dashboard;
