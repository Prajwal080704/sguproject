import { Grid, Card, CardContent, Typography } from "@mui/material";


const studentsCount = 20;
const jobsCount = 12;
const applicationsCount = 45;

export default function AdminDashboard() {
  return (
    <Grid container spacing={2} p={3}>

      
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Total Students</Typography>
            <Typography variant="h4">{studentsCount}</Typography>
          </CardContent>
        </Card>
      </Grid>

  
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Total Jobs</Typography>
            <Typography variant="h4">{jobsCount}</Typography>
          </CardContent>
        </Card>
      </Grid>

      
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Applications</Typography>
            <Typography variant="h4">{applicationsCount}</Typography>
          </CardContent>
        </Card>
      </Grid>

    </Grid>
  );
}
