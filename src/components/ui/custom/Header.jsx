import React from 'react';
import { Button } from '../button';

function Header() {
  return (
    <div className="p-4 flex justify-between items-center shadow-md bg-white dark:bg-gray-800">
      <img src="logo.svg" alt="logo" />
      <div>
        <Button>Sign In</Button>
      </div>
    </div>
  );
}

export default Header;
