import { Grid, Card, CardContent, TextField, Button, Typography, MenuItem } from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminPostJob() {

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Job Posted Successfully!");
  };

  return (
    <>
      <Grid container justifyContent="center" p={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Post New Job
              </Typography>

              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Company Name"
                  margin="normal"
                  required
                />

                <TextField
                  fullWidth
                  label="Job Role"
                  margin="normal"
                  required
                />

                <TextField
                  fullWidth
                  select
                  label="Job Type"
                  margin="normal"
                  required
                >
                  <MenuItem value="Full Time">Full Time</MenuItem>
                  <MenuItem value="Internship">Internship</MenuItem>
                </TextField>

                <TextField
                  fullWidth
                  label="CTC / Stipend"
                  margin="normal"
                  required
                />

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Post Job
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ToastContainer position="top-right" />
    </>
  );
}
