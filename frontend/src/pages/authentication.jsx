import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CssBaseline from '@mui/material/CssBaseline';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';
import Snackbar from '@mui/material/Snackbar';

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const SignInContainer = styled(Stack)(({ theme }) => ({
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

export default function Authentication() {
  
  const [username , setUsername] = React.useState(""); 
  const [password , setPassword] = React.useState(""); 
  const [email , setEmail ] = React.useState(""); 
  const [name , setName ] = React.useState(""); 
  const [error , setError] = React.useState(""); 
  const [message , setMessage ] = React.useState(""); 

  const [formState , setFormState ] = React.useState(0); 
  const [open , setOpen ] = React.useState(false);
  
  const {handleRegister , handleLogin } = React.useContext(AuthContext); 

  const handleAuth = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      let result;

      if (formState === 0) {
        result = await handleLogin(username, password);
      } else {
        result = await handleRegister(name || username, email, username, password);
      }

      const responseMessage =
        typeof result === "string"
          ? result
          : result?.message || (formState === 0 ? "Signed in successfully" : "Signed up successfully");

      setMessage(responseMessage);
      setOpen(true);
    } catch (err) {
      const backendMessage =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to reach the server. Make sure the backend is running.";

      setError(backendMessage);
      setOpen(true);
    }
  };
  

  return (
    <>
      <CssBaseline enableColorScheme />
      <SignInContainer direction="column" sx={{ justifyContent: 'space-between' }}>
        <Card variant="outlined">
          
          {formState === 0 ? 
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Sign in
          </Typography> : <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Sign up
          </Typography>}
          
          <Box
            component="form"
           
            noValidate
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: 2,
            }}
          >
            {formState === 1 ? (
              <>
                <FormControl>
                  <FormLabel htmlFor="name">Name</FormLabel>
                  <TextField
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Full name"
                    autoFocus
                    required
                    fullWidth
                    variant="outlined"
                    onChange={(e) => setName(e.target.value)}
                  />
                </FormControl>
                <FormControl>
                  <FormLabel htmlFor="email">Email</FormLabel>
                  <TextField
                    id="email"
                    type="text"
                    name="email"
                    placeholder="Email"
                    required
                    fullWidth
                    variant="outlined"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </FormControl>
              </>
            ) : null}
            

            <FormControl>
              <FormLabel htmlFor="username">Username</FormLabel>
              
              <TextField
                
                id="username"
                type="text"
                name="username"
                placeholder="Username"
                onChange={(e)=>setUsername(e.target.value)}
                
                autoFocus
                required
                fullWidth
                variant="outlined"
                
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Password</FormLabel>
              <TextField
               
                
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="current-password"
                autoFocus
                required
                fullWidth
                variant="outlined"
                onChange={(e)=>setPassword(e.target.value)}

                
              />
            </FormControl>
            <p style={{color : "red"}}>{error}</p>
            <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label="Remember me"
            />
            {formState === 0 ? <Button
              type="submit"
              fullWidth
              variant="contained"
              onClick={(event) => handleAuth(event)}
            >
              Sign in
            </Button> : <Button
              type="submit"
              fullWidth
              variant="contained"
              onClick={(event) => handleAuth(event)}
            >
              Sign up
            </Button>}
            
          </Box>
          
          
          {formState === 0 ? <Typography sx={{ textAlign: 'center' }}>
              Don&apos;t have an account?{' '}
              <button
                href="/material-ui/getting-started/templates/sign-in/"
                style={{border : "none" , color : "blue" , backgroundColor : "white" , cursor : "pointer"}}
                sx={{ alignSelf: 'center' }}
                onClick={()=>{
                  setFormState(1); 
                }}
              >
                Sign up
              </button>
            </Typography> : <Typography sx={{ textAlign: 'center' }}>
              Already have an account?{' '}
              <button
                href="/material-ui/getting-started/templates/sign-in/"
                style={{border : "none" , color : "blue" , backgroundColor : "white" , cursor : "pointer"}}
                sx={{ alignSelf: 'center' }}
                onClick={()=>{
                  setFormState(0); 
                }}
              >
                Sign in
              </button>
            </Typography>}

            <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)} message={message || error} />
            
        </Card>
      </SignInContainer>
    </>
  );
}