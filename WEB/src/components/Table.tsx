type Props = React.Component<"table"> & {
    tr: string
}

export function Table(){
    return (
        <table>
            <tr>
                <th>Atualizado em</th>
                <th>ID</th>
                <th>Título</th>
                <th>Serviço</th>
                <th>Valor total</th>
                <th>Técnico</th>
                <th>Status</th>
            </tr>
            <tr>
                <td>13/04/25 20:56</td>
                <td>00003</td>
                <td>Rede lenta</td>
                <td>Instalação de Rede	</td>
                <td>R$ 180,00</td>
                <td>Carlos Silva</td>
                <td>Aberto</td>
            </tr>
            <tr>
                <td>12/04/25 15:20</td>
                <td>00004</td>
                <td>Backup não está funcionando</td>
                <td>Recuperação de Dados</td>
                <td>R$ 200,00</td>
                <td>Carlos Silva</td>
                <td>Aberto</td>
            </tr>
            <tr>
                <td>12/04/25 09:01</td>
                <td>00001</td>
                <td>Computador não liga</td>
                <td>Manutenção de Hardware</td>
                <td>R$ 150,00</td>
                <td>Carlos Silva</td>
                <td>Em atendimento</td>
            </tr>
            <tr>
                <td>10/04/25 10:15</td>
                <td>00002</td>
                <td>Instalação de software de gestão</td>
                <td>Suporte de Software</td>
                <td>R$ 200,00</td>
                <td>Ana Oliveira</td>
                <td>Encerrado</td>
            </tr>
            <tr>
                <td>11/04/25 15:16</td>
                <td>00005</td>
                <td>Meu fone não conecta no computador</td>
                <td>Suporte de Software</td>
                <td>R$ 80,00</td>
                <td>Ana Oliveira</td>
                <td>Encerrado</td>
            </tr>
        </table>
    )
}