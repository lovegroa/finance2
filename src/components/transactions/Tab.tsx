import {Box} from '@mui/material';

type Props = {
  children?: React.ReactNode;
  idPrefix: string;
  index: number;
  value: number;
};

export default function Tab({idPrefix, index, value, children}: Props) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`${idPrefix}-tabpanel-${index}`}
      aria-labelledby={`${idPrefix}-tab-${index}`}
    >
      {value === index ? <Box>{children}</Box> : null}
    </div>
  );
}
