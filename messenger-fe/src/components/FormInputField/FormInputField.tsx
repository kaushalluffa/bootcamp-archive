import { FormControl, FormHelperText, IconButton, TextField, Tooltip } from '@mui/material';
import { FormInputFields } from '../componentTypes';
import { Info } from '@mui/icons-material';

const FormInputField = (input: FormInputFields<string>) => {
  return (
    <FormControl>
      <TextField
        error={input?.formFieldError}
        size="small"
        placeholder={input?.label}
        value={input?.value}
        type={input?.showPassword ? "text" : input?.type}
        InputProps={{
          endAdornment: (
            <IconButton
              disableRipple
              onClick={() => {
                if (input?.setShowPassword) {
                  input?.setShowPassword((prev: boolean) => !prev);
                }
              }}
              sx={{ gap: 1 }}
            >
              {(input?.showPassword as boolean)
                ? (input?.showIcon as JSX.Element)
                : (input?.icon as JSX.Element)}
              <Tooltip placement="right" arrow title={input?.tooltipTitle}>
                <Info />
              </Tooltip>
            </IconButton>
          ),
        }}
        onChange={(
          e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
        ) => {

            input?.setValue(e, input?.fieldType)
        }}
      />
      {input?.formFieldError && (
        <FormHelperText error={input?.formFieldError}>
          {input?.tooltipTitle}
        </FormHelperText>
      )}
    </FormControl>
  );
};
export default FormInputField