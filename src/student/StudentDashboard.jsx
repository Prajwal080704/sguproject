import { Grid, Card, CardContent, Typography } from "@mui/material";



export default function StudentDashboard() {

  return (

    <Grid container spacing={2} p={3}>

      <Grid item xs={12} md={4}>

        <Card>

          <CardContent>

            <Typography variant="h6">Total Jobs</Typography>

            <Typography variant="h4">12</Typography>

          </CardContent>

        </Card>

      </Grid>



      <Grid item xs={12} md={4}>

        <Card>

          <CardContent>

            <Typography variant="h6">Applied</Typography>

            <Typography variant="h4">5</Typography>

          </CardContent>

        </Card>

      </Grid>

    </Grid>

  );

}