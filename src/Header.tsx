type HeaderProps = {
  studentCount: number;
};

const Header = ({ studentCount }: HeaderProps) => {
  return (
    <header>
      <h1>Student Information System</h1>
      <p>Total Students: {studentCount}</p>
    </header>
  );
};

export default Header;
