import React, { useEffect, useState } from "react";
import { Typography, Card, CardContent, Button, Box } from "@mui/material";

import { useParams, Link as RouterLink } from "react-router-dom";

import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(null);
    fetchModel(`https://7s373w-8081.csb.app/api/user/${userId}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user detail:", error);
      });
  }, [userId]);

  if (!user) {
    return <Typography variant="h5">Không tìm thấy người dùng.</Typography>;
  }

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 4 }}>
      <CardContent>
        <Typography variant="h4" component="div" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>

        <Typography variant="body1" color="text.secondary" gutterBottom>
          <strong>Vị trí:</strong> {user.location}
        </Typography>

        <Typography variant="body1" color="text.secondary" gutterBottom>
          <strong>Nghề nghiệp:</strong> {user.occupation}
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph>
          <strong>Mô tả:</strong> {user.description}
        </Typography>

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Button
            variant="contained"
            color="primary"
            component={RouterLink}
            to={`/photos/${user._id}`}
          >
            Xem ảnh của {user.first_name}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
