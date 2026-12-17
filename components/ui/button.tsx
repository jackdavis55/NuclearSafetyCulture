import {Slot} from '@radix-ui/react-slot';
import type {ComponentProps} from 'react';

export function Button({asChild,variant='primary',className='',...props}:ComponentProps<'button'> & {
  asChild?:boolean; variant?:'primary'|'outline'|'ghost';
}) {
  const Component = asChild ? Slot : 'button';
  return <Component data-slot="button" className={`button button-${variant} ${className}`} {...props}/>;
}
