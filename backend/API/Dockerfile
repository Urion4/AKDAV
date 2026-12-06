
# Etapa 1: Compilar la API
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["API.csproj", "./"]
RUN dotnet restore "API.csproj"

COPY . .
RUN dotnet publish "API.csproj" -c Release -o /app/publish

# Etapa 2: Ejecutar la API
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 10000

ENTRYPOINT ["sh", "-c", "dotnet API.dll --urls http://0.0.0.0:${PORT:-10000}"]
