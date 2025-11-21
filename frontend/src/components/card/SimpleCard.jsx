import { Grid, Card, CardHeader, CardMedia, CardContent, Typography, Rating } from "@mui/material";

const SimpleCard = ({ product }) => {
  return (
    <Card sx={{ minWidth: 345, maxWidth: 345 }}>
      <CardMedia component="img" height="194" image={product.image} />
      <CardHeader title={product.title} />
      <CardContent sx={{display: "flex", flexDirection: "column", gap: .5 }}>
         <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <strong>Categoria: </strong> {product.category}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <strong>Precio: </strong> ${product.price}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <strong>Descripción:</strong> {product.description}
        </Typography>
        <Grid container alignItems="center">
            <Rating readOnly name="simple-uncontrolled" value={product.rating.rate} precision={0.1} />
            <Typography component="legend">({product.rating.count})</Typography>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default SimpleCard;
