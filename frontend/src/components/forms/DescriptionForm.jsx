import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function DescriptionForm({label,rows,value,name,onChange,onBlur,error,helperText}) {
  return (
    <TextField
        id="outlined-multiline-static"
        label={label}
        multiline
        rows={rows}
        sx={{width:"100%"}}
        value={value}
        name={name}
        onChange={onChange}
        onBlur={onBlur}
        error={error}
        helperText={helperText}
    />
  );
}
