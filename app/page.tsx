import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

export default function ButtonAppBar() {
  return (
    <Box position="static" sx={{ flexGrow: 1, width:"80%", margin:"auto"}}>
        <Box sx={{display:"flex", flexDirection:"row", justifyContent:"space-around"}}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu" 
            sx={{ mr: 2 , "&:hover":{   backgroundColor: "orange"}}}
          >
            icon
          </IconButton>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, "&:hover":{   backgroundColor: "orange", } , paddingTop:"15px"}}>
            content
          </Typography>
          <Button color="inherit"sx={{bgcolor:"orange"}}>button</Button>
        </Box>
    </Box>
  );
}

