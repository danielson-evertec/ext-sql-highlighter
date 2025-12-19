SET NOCOUNT on

DECLARE @sql NVARCHAR(4000);
DECLARE @entidade INT;
DECLARE @bdseg VARCHAR(50);
IF OBJECT_ID('tempdb..#clientes') IS NOT NULL DROP TABLE #clientes;


SELECT DISTINCT Entidade
INTO #clientes
FROM BDEntidade.dbo.Entidade AS E
where  entidade in (
	    9,   -- prebeg
    38,  -- previndus
    44,  -- unisys
    46,  -- funbep
    57,  -- weg
    64,  -- funepp
    68,  -- unileverprev
    69,  -- previscania
    72,  -- prhosper
    76,  -- iapp
    77,  -- novartis
    90,  -- boticario
    96,  -- itausa
    105, -- fpp
    111, -- visteonprev
    119, -- visaoprev
    123, -- enerprev
    124, -- ifmprev
    126, -- saobernardo
    127, -- mbprev
    131, -- itaubank
    132, -- itaubancopac
    136, -- multipla
    137, -- banorte
    138, -- ubb
    139, -- inovarprevidencia
    141, -- previgm
    142, -- promon
    144, -- itaubancoppu
    145, -- itaubancobdcd
    146, -- brfprevidencia
    148, -- ibm
    150, -- itaubanco002-acmv
    151, -- itaubancocd
    152, -- franprev
    153, -- itaubancolam
    158, -- redecardcd
    159, -- eletros
    160, -- itaubancoprincipal
    162, -- vivaprev
    163, -- citiprevi
    164, -- libertas
    165, -- usiminas
    179, -- elos
    181, -- multiprev
    183, -- fusan
    185, -- centrus
    189, -- ecos
    190, -- sebraeprevidencia
    191, -- preveme
    194, -- capef
    307, -- multicoop
    310  -- banesprev
)


/*
	BDados
	BDprocesso
	bdseguridade
  bdpagamento
*/
DECLARE @nomeBanco VARCHAR(50) SET @nomeBanco = 'bdpagamento';

drop table if exists #massa
create table #massa (
  base nvarchar(max)
)

WHILE ( ( SELECT COUNT(1) FROM [#clientes]) <> 0 )
BEGIN
	SELECT TOP 1 @entidade = Entidade
	FROM [#clientes] AS C;

  insert into #massa 
  select BDEntidade.dbo.[fn_BDados](@entidade, @nomeBanco)

  DELETE FROM #clientes
	WHERE Entidade = @entidade

END

select *
from   #massa