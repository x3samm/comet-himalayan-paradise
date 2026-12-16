function disabled() {
  return Response.json({message: "Design preview only. Nothing was sent or saved."}, {status: 403});
}
export { disabled as GET, disabled as POST, disabled as PUT, disabled as PATCH, disabled as DELETE };
